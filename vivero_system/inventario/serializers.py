from rest_framework import serializers
from .models import Producto, Categoria, Vivero


class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = '__all__'


class ProductoSerializer(serializers.ModelSerializer):
    categoria = CategoriaSerializer(read_only=True)
    categoria_id = serializers.PrimaryKeyRelatedField(
        queryset=Categoria.objects.all(),
        source="categoria",
        write_only=True
    )

    class Meta:
        model = Producto
        fields = [
            'id',
            'nombre',
            'descripcion',
            'tipo',
            'cantidad',
            'precio',
            'fecha_vencimiento',
            'imagen',
            'categoria',
            'categoria_id'
        ]


# 🔥 NUEVO SERIALIZER PARA VIVERO
class ViveroSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vivero
        fields = "__all__"
