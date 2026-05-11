from django.core.mail import send_mail
from django.conf import settings
from rest_framework.decorators import api_view, throttle_classes
from rest_framework.throttling import AnonRateThrottle
from rest_framework.response import Response
from rest_framework import status

from .models import Project, ContactMessage
from .serializers import ProjectSerializer, ContactMessageSerializer


@api_view(['GET'])
def project_list(request):
    """Return all projects ordered by `order` field."""
    projects = Project.objects.all()
    serializer = ProjectSerializer(projects, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['POST'])
@throttle_classes([AnonRateThrottle])
def contact_submit(request):
    """
    Accepts a contact form submission.
    Saves to DB and optionally sends a notification email.
    """
    serializer = ContactMessageSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(
            {'success': False, 'errors': serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )

    contact_msg = serializer.save()

    # ─── Optionally send email notification ──────────────────────────────────
    try:
        recipient = getattr(settings, 'CONTACT_RECIPIENT_EMAIL', None)
        if recipient:
            send_mail(
                subject=f"[Portfolio] {contact_msg.subject}",
                message=(
                    f"From: {contact_msg.name} <{contact_msg.email}>\n\n"
                    f"{contact_msg.message}"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[recipient],
                fail_silently=True,
            )
    except Exception:
        # Email failure should not block the response
        pass

    return Response(
        {'success': True, 'message': "Thanks for reaching out! I'll get back to you soon."},
        status=status.HTTP_201_CREATED
    )
