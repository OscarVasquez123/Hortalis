from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.core.mail import send_mail
from .models import Vivero, SolicitudAcceso, CodigoRecuperacion

Usuario = get_user_model()


# ------------------- Serializers básicos -------------------

class UsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuario
        fields = ["id", "email", "nombre", "apellido"]


class ViveroSerializer(serializers.ModelSerializer):
    dueno = UsuarioSerializer(read_only=True)

    class Meta:
        model = Vivero
        fields = ["id", "nombre", "dueno"]


# ------------------- Registro de dueño -------------------

class RegistroDuenoSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=6)
    nombre = serializers.CharField(max_length=100)
    apellido = serializers.CharField(max_length=100)
    nombre_vivero = serializers.CharField(max_length=200)

    def validate_email(self, value):
        if Usuario.objects.filter(email=value).exists():
            raise serializers.ValidationError("Ya existe un usuario con este correo.")
        return value

    def validate_nombre_vivero(self, value):
        if Vivero.objects.filter(nombre__iexact=value).exists():
            raise serializers.ValidationError("Ya existe un vivero con ese nombre.")
        return value

    def create(self, validated_data):
        email = validated_data["email"]
        password = validated_data["password"]
        nombre = validated_data["nombre"]
        apellido = validated_data["apellido"]
        nombre_vivero = validated_data["nombre_vivero"]

        usuario = Usuario.objects.create_user(
            email=email,
            username=email,
            nombre=nombre,
            apellido=apellido,
            password=password,
            is_active=False
        )

        # Generar código de confirmación y enviarlo por correo
        codigo = usuario.generar_codigo_confirmacion()
        send_mail(
            "Confirma tu cuenta de Vivero",
            f"Hola {usuario.nombre}, tu código de confirmación es: {codigo}",
            None,
            [usuario.email],
        )

        vivero = Vivero.objects.create(nombre=nombre_vivero, dueno=usuario)
        vivero.usuarios.add(usuario)
        return {"usuario": usuario, "vivero": vivero}


# ------------------- Confirmación de código -------------------

class ConfirmarCodigoSerializer(serializers.Serializer):
    email = serializers.EmailField()
    codigo = serializers.CharField(max_length=6)

    def validate(self, data):
        try:
            usuario = Usuario.objects.get(email=data["email"])
        except Usuario.DoesNotExist:
            raise serializers.ValidationError("Usuario no existe.")

        if usuario.codigo_confirmacion != data["codigo"]:
            raise serializers.ValidationError("Código incorrecto.")
        return data

    def save(self):
        usuario = Usuario.objects.get(email=self.validated_data["email"])
        usuario.is_active = True
        usuario.codigo_confirmacion = None
        usuario.save()
        return usuario


# ------------------- Solicitud de acceso a vivero -------------------

class SolicitudAccesoSerializer(serializers.ModelSerializer):
    solicitante = UsuarioSerializer(read_only=True)
    vivero = ViveroSerializer(read_only=True)
    vivero_nombre = serializers.CharField(write_only=True)

    class Meta:
        model = SolicitudAcceso
        fields = ["id", "solicitante", "vivero", "vivero_nombre", "estado", "creado"]
        read_only_fields = ["estado", "creado"]

    def create(self, validated_data):
        request = self.context["request"]
        usuario = request.user
        nombre_vivero = validated_data["vivero_nombre"]
        try:
            vivero = Vivero.objects.get(nombre__iexact=nombre_vivero)
        except Vivero.DoesNotExist:
            raise serializers.ValidationError({"vivero_nombre": "Ese vivero no existe."})

        solicitud, _ = SolicitudAcceso.objects.get_or_create(
            solicitante=usuario, vivero=vivero, defaults={}
        )
        return solicitud


# ------------------- Recuperación de contraseña -------------------

class SolicitarRecuperacionSerializer(serializers.Serializer):
    email = serializers.EmailField()

    def validate_email(self, value):
        if not Usuario.objects.filter(email=value).exists():
            raise serializers.ValidationError("No existe un usuario con este correo.")
        return value


class ConfirmarRecuperacionSerializer(serializers.Serializer):
    email = serializers.EmailField()
    codigo = serializers.CharField(max_length=6)
    nueva_password = serializers.CharField(write_only=True, min_length=6)

    def validate(self, data):
        try:
            usuario = Usuario.objects.get(email=data["email"])
        except Usuario.DoesNotExist:
            raise serializers.ValidationError("Usuario no encontrado.")

        # Obtener el último código válido y no usado
        codigo_obj = CodigoRecuperacion.objects.filter(
            usuario=usuario, codigo=data["codigo"], usado=False
        ).last()

        if not codigo_obj:
            raise serializers.ValidationError("Código inválido.")
        if not codigo_obj.es_valido():
            raise serializers.ValidationError("Código expirado o ya usado.")

        data["usuario"] = usuario
        data["codigo_obj"] = codigo_obj
        return data

    def save(self, **kwargs):
        usuario = self.validated_data["usuario"]
        nueva_password = self.validated_data["nueva_password"]
        codigo_obj = self.validated_data["codigo_obj"]

        # Cambiar la contraseña
        usuario.set_password(nueva_password)
        usuario.save()

        # Marcar código como usado
        codigo_obj.usado = True
        codigo_obj.save()

        # Enviar correo de confirmación de cambio de contraseña
        send_mail(
            "Contraseña cambiada con éxito",
            f"Hola {usuario.nombre}, tu contraseña ha sido cambiada correctamente.",
            None,
            [usuario.email],
            fail_silently=False,
        )

        return usuario
