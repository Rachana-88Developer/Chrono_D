from django.core.management.base import BaseCommand
from wellness.models import Role

class Command(BaseCommand):
    help = 'Seed initial roles'

    def handle(self, *args, **kwargs):
        roles = ["PATIENT", "PROVIDER", "ADMIN", "SUPPORT"]
        for role_name in roles:
            Role.objects.get_or_create(name=role_name)
        self.stdout.write(self.style.SUCCESS('Successfully seeded roles'))
