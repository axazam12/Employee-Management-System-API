from django.db import models
from django.contrib.auth.models import User
import jsonfield

class FormTemplate(models.Model):
    name = models.CharField(max_length=200)
    fields = models.JSONField()  # store list of fields dynamically
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Employee(models.Model):
    template = models.ForeignKey(FormTemplate, on_delete=models.CASCADE)
    data = models.JSONField()  # store employee data dynamically
    created_at = models.DateTimeField(auto_now_add=True)

