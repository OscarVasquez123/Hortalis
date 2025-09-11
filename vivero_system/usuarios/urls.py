from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    RegistroDuenoAPIView,
    SolicitarAccesoAPIView,
    AprobarRechazarSolicitudAPIView,
    ConfirmarCodigoAPIView,
    SolicitarRecuperacionAPIView,
    ConfirmarRecuperacionAPIView,  
    MisViverosAPIView,
)

router = DefaultRouter()
# Si más adelante tienes ViewSets, los registras aquí
# router.register(r"viveros", ViveroViewSet, basename="vivero")

urlpatterns = [
    # Registro y confirmación de cuenta
    path("auth/registro-dueno/", RegistroDuenoAPIView.as_view(), name="registro-dueno"),
    path("auth/confirmar-codigo/", ConfirmarCodigoAPIView.as_view(), name="confirmar-codigo"),

    # Login y refresh con JWT
    path("auth/login/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("auth/refresh/", TokenRefreshView.as_view(), name="token_refresh"),

    # Solicitudes de acceso a vivero
    path("solicitar-acceso/", SolicitarAccesoAPIView.as_view(), name="solicitar-acceso"),
    path("solicitudes/<int:pk>/accion/", AprobarRechazarSolicitudAPIView.as_view(), name="aprobar-rechazar-solicitud"),

    # Recuperación de contraseña
    path("password-reset/request/", SolicitarRecuperacionAPIView.as_view(), name="password_reset_request"),
    path("password-reset/confirm/", ConfirmarRecuperacionAPIView.as_view(), name="password_reset_confirm"),

    # Incluimos el router (por si luego hay viewsets)
    path("", include(router.urls)),

    #viveros
    path("mis-viveros/", MisViverosAPIView.as_view(), name="mis-viveros"),

]
