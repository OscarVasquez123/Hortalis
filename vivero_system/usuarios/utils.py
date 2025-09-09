from django.core.mail import send_mail
import random

def enviar_codigo(user):
    codigo = f"{random.randint(100000, 999999)}"
    user.codigo_confirmacion = codigo
    user.save()
    send_mail(
        'Confirma tu cuenta',
        f'Tu código de confirmación es: {codigo}',
        'tu_correo@gmail.com',  # Remitente
        [user.correo],          # Destinatario
        fail_silently=False,
    )
