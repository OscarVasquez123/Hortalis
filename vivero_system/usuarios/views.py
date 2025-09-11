from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from django.contrib.auth import get_user_model
from django.core.mail import send_mail
from django.utils.crypto import get_random_string
from .serializers import (
    UsuarioSerializer, ViveroSerializer, RegistroDuenoSerializer,
    ConfirmarCodigoSerializer, SolicitudAccesoSerializer,
    SolicitarRecuperacionSerializer, ConfirmarRecuperacionSerializer
)
from .models import CodigoRecuperacion, SolicitudAcceso, Vivero


Usuario = get_user_model()


# --- Registro de dueño ---
class RegistroDuenoAPIView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = RegistroDuenoSerializer

    def post(self, request):
        ser = self.get_serializer(data=request.data)
        ser.is_valid(raise_exception=True)
        result = ser.save()
        usuario, vivero = result["usuario"], result["vivero"]

        return Response(
            {
                "usuario": UsuarioSerializer(usuario).data,
                "vivero": ViveroSerializer(vivero).data,
            },
            status=status.HTTP_201_CREATED,
        )


# --- Confirmar código recibido por correo ---
class ConfirmarCodigoAPIView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = ConfirmarCodigoSerializer

    def post(self, request):
        ser = self.get_serializer(data=request.data)
        ser.is_valid(raise_exception=True)
        usuario = ser.save()
        return Response({"detail": "Cuenta confirmada correctamente"})


# --- Solicitar acceso a un vivero ---
class SolicitarAccesoAPIView(generics.GenericAPIView):
    serializer_class = SolicitudAccesoSerializer
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        ser = self.get_serializer(data=request.data, context={"request": request})
        ser.is_valid(raise_exception=True)
        solicitud = ser.save()

        dueno = solicitud.vivero.dueno
        send_mail(
            f"Solicitud de acceso a {solicitud.vivero.nombre}",
            f"El usuario {request.user.email} solicitó acceso a tu vivero.",
            None,
            [dueno.email],
        )
        return Response(SolicitudAccesoSerializer(solicitud).data, status=201)


# --- Aprobar o rechazar solicitudes ---
class AprobarRechazarSolicitudAPIView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        accion = request.query_params.get("accion")
        if accion not in ("aceptar", "rechazar"):
            return Response({"detail": "Acción inválida"}, status=400)

        try:
            solicitud = SolicitudAcceso.objects.select_related("vivero", "solicitante").get(pk=pk)
        except SolicitudAcceso.DoesNotExist:
            return Response({"detail": "Solicitud no existe"}, status=404)

        if solicitud.vivero.dueno != request.user:
            return Response({"detail": "No autorizado"}, status=403)

        if accion == "aceptar":
            solicitud.estado = SolicitudAcceso.ACEPTADA
            solicitud.vivero.usuarios.add(solicitud.solicitante)
            mensaje = "Tu acceso fue aprobado."
        else:
            solicitud.estado = SolicitudAcceso.RECHAZADA
            mensaje = "Tu acceso fue rechazado."

        solicitud.save()

        send_mail(
            f"Resultado de solicitud a {solicitud.vivero.nombre}",
            mensaje,
            None,
            [solicitud.solicitante.email],
        )

        return Response({"estado": solicitud.estado})


# --- Recuperación de contraseña ---
class SolicitarRecuperacionAPIView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = SolicitarRecuperacionSerializer

    def post(self, request):
        ser = self.get_serializer(data=request.data)
        ser.is_valid(raise_exception=True)

        email = ser.validated_data["email"]
        usuario = Usuario.objects.get(email=email)

        # Generar un código de 6 dígitos numéricos
        codigo = get_random_string(length=6, allowed_chars="0123456789")

        # Crear un nuevo código temporal (15 min por defecto en el modelo)
        codigo_obj = CodigoRecuperacion.objects.create(usuario=usuario, codigo=codigo)

        # Enviar correo
        send_mail(
            "Recuperación de contraseña",
            f"Hola {usuario.nombre}, tu código de recuperación es: {codigo_obj.codigo}. "
            "Este código expira en 15 minutos.",
            None,
            [usuario.email],
            fail_silently=False,
        )

        return Response({"detail": "Se envió un código de recuperación a tu correo"})


class ConfirmarRecuperacionAPIView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = ConfirmarRecuperacionSerializer

    def post(self, request):
        ser = self.get_serializer(data=request.data)
        ser.is_valid(raise_exception=True)

        usuario = ser.save()

        # Marcar el código como usado
        CodigoRecuperacion.objects.filter(usuario=usuario).delete()

        return Response({"detail": "Contraseña cambiada con éxito"})


# --- Endpoint para obtener los viveros del usuario logueado ---
class MisViverosAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        usuario = request.user
        # Viveros donde el usuario es dueño o está asociado
        viveros = Vivero.objects.filter(dueno=usuario) | Vivero.objects.filter(usuarios=usuario)
        # Eliminamos duplicados y retornamos solo id y nombre
        data = [{"id": v.id, "nombre": v.nombre} for v in viveros.distinct()]
        return Response(data)
