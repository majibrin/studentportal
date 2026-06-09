from rest_framework import serializers
from .models import Student, FeeCategory, Payment


class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = '__all__'


class FeeCategorySerializer(serializers.ModelSerializer):
    vat = serializers.SerializerMethodField()
    total = serializers.SerializerMethodField()

    class Meta:
        model = FeeCategory
        fields = ['id', 'name', 'base_amount', 'charges', 'description', 'vat', 'total']

    def get_vat(self, obj):
        return str(obj.vat())

    def get_total(self, obj):
        return str(obj.total())


class PaymentSerializer(serializers.ModelSerializer):
    fee_category_name = serializers.CharField(source='fee_category.name', read_only=True)
    vat = serializers.SerializerMethodField()
    total = serializers.SerializerMethodField()

    class Meta:
        model = Payment
        fields = [
            'id', 'student', 'fee_category', 'fee_category_name',
            'amount', 'charges', 'vat', 'total',
            'reference_id', 'status', 'date_created'
        ]

    def get_vat(self, obj):
        return str(obj.vat())

    def get_total(self, obj):
        return str(obj.total())
