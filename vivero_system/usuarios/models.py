from django.contrib.auth.models import AbstractUser
from django.db import models
import uuid
from django.utils.timezone import now, timedelta


def default_expiration():
    """Devuelve la fecha de expiración del código (15 min después de crearlo)."""
    return now() + timedelta(minutes=15)


class Usuario(AbstractUser):
    email = models.EmailField(unique=True)
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    codigo_confirmacion = models.CharField(max_length=6, blank=True, null=True)  # código temporal
    is_active = models.BooleanField(default=False)  # inicialmente inactivo

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username", "nombre", "apellido"]

    def generar_codigo_confirmacion(self):
        """Genera un código de 6 dígitos aleatorio"""
        codigo = str(uuid.uuid4().int)[:6]
        self.codigo_confirmacion = codigo
        self.save()
        return codigo


class Vivero(models.Model):
    nombre = models.CharField(max_length=200, unique=True)
    dueno = models.ForeignKey(Usuario, related_name="viveros_propios", on_delete=models.CASCADE)
    usuarios = models.ManyToManyField(Usuario, related_name="viveros_asociados", blank=True)

    def __str__(self):
        return self.nombre


class SolicitudAcceso(models.Model):
    PENDIENTE = "pendiente"
    ACEPTADA = "aceptada"
    RECHAZADA = "rechazada"
    ESTADOS = [(PENDIENTE, "Pendiente"), (ACEPTADA, "Aceptada"), (RECHAZADA, "Rechazada")]

    solicitante = models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name="solicitudes")
    vivero = models.ForeignKey(Vivero, on_delete=models.CASCADE, related_name="solicitudes")
    estado = models.CharField(max_length=10, choices=ESTADOS, default=PENDIENTE)
    creado = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("solicitante", "vivero")

    def __str__(self):
        return f"{self.solicitante.email} -> {self.vivero.nombre} ({self.estado})"


class CodigoRecuperacion(models.Model):
    usuario = models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name="codigos_recuperacion")
    codigo = models.CharField(max_length=6)
    creado = models.DateTimeField(auto_now_add=True)
    expiracion = models.DateTimeField(default=default_expiration)
    usado = models.BooleanField(default=False)

    def es_valido(self):
        return not self.usado and now() < self.expiracion

    def __str__(self):
        return f"Código {self.codigo} para {self.usuario.email}"
