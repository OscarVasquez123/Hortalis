from django.contrib import admin
from django.urls import path, include
from rest_framework import routers
from inventario.views import ProductoViewSet, CategoriaViewSet, ViveroViewSet  # 👈 importar también Vivero
from django.conf import settings
from django.conf.urls.static import static

router = routers.DefaultRouter()
router.register(r'productos', ProductoViewSet)
router.register(r'categorias', CategoriaViewSet)
router.register(r'viveros', ViveroViewSet)  # 👈 registrar el endpoint de Viveros

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path("api/", include("usuarios.urls")),    # 👈 tus urls de usuarios
]

# Servir archivos multimedia en desarrollo
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
