from decimal import Decimal
from django.db import models


class Student(models.Model):
    registration_no = models.CharField(max_length=20, unique=True)
    password = models.CharField(max_length=100, default='default123')
    has_changed_password = models.BooleanField(default=False)
    full_name = models.CharField(max_length=100)
    course = models.CharField(max_length=100, blank=True)
    level = models.IntegerField(default=100)
    gender = models.CharField(max_length=10, blank=True)
    marital_status = models.CharField(max_length=20, blank=True)
    state_of_origin = models.CharField(max_length=50, blank=True)
    lga = models.CharField(max_length=50, blank=True)
    dob = models.DateField(null=True, blank=True)
    place_of_birth = models.CharField(max_length=50, blank=True)
    email = models.EmailField()
    gsm_number = models.CharField(max_length=15, blank=True)
    home_address = models.TextField(blank=True)
    emergency_contact_name = models.CharField(max_length=100, blank=True)
    emergency_contact_gsm = models.CharField(max_length=15, blank=True)

    def __str__(self):
        return f"{self.full_name} ({self.registration_no})"


class FeeCategory(models.Model):
    name = models.CharField(max_length=100)
    base_amount = models.DecimalField(max_digits=10, decimal_places=2)
    charges = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    description = models.CharField(max_length=200, blank=True)

    def vat(self):
        return round(self.base_amount * Decimal('0.075'), 2)

    def total(self):
        return self.base_amount + self.charges + self.vat()

    def __str__(self):
        return self.name


class Payment(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Payment Received', 'Payment Received'),
        ('Failed', 'Failed'),
    ]
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    fee_category = models.ForeignKey(FeeCategory, on_delete=models.PROTECT)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    charges = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    reference_id = models.CharField(max_length=100, unique=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    date_created = models.DateTimeField(auto_now_add=True)

    def vat(self):
        return round(self.amount * Decimal('0.075'), 2)

    def total(self):
        return self.amount + self.charges + self.vat()

    def __str__(self):
        return f"{self.student.full_name} - {self.fee_category.name}"
