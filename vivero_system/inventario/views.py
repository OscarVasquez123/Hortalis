from rest_framework import viewsets
from .models import Producto, Categoria, Vivero
from .serializers import ProductoSerializer, CategoriaSerializer, ViveroSerializer


class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer


class ProductoViewSet(viewsets.ModelViewSet):
    queryset = Producto.objects.all()
    serializer_class = ProductoSerializer


class ViveroViewSet(viewsets.ModelViewSet):
    queryset = Vivero.objects.all()
    serializer_class = ViveroSerializer
