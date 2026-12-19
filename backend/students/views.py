from django.shortcuts import render
from rest_framework import viewsets
from .models import Student
from .serializers import StudentSerializer

# Create your views here.

class StudentViewSet(viewsets.ModelViewSet):

    queryset = Student.objects.all().order_by('-created_at')
    serializer_class = StudentSerializer

    filterset_fields = ['department', 'status']

    search_fields = [
        'first_name',
        'last_name',
        'email',
        'roll_number',
    ]

    ordering_fields = ['created_at', 'first_name', 'admission_date']
