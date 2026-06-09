from decimal import Decimal
from rest_framework import viewsets, status
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import AccessToken
from .models import Student, FeeCategory, Payment
from .serializers import StudentSerializer, FeeCategorySerializer, PaymentSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
@authentication_classes([])
def login_view(request):
    reg_no = request.data.get('registration_no')
    password = request.data.get('password')

    if not reg_no or not password:
        return Response(
            {'error': 'Registration number and password are required.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        student = Student.objects.get(registration_no=reg_no, password=password)
    except Student.DoesNotExist:
        return Response(
            {'error': 'Invalid credentials.'},
            status=status.HTTP_401_UNAUTHORIZED
        )

    token = AccessToken()
    token['student_id'] = student.id

    return Response({
        'token': str(token),
        'student': StudentSerializer(student).data
    }, status=status.HTTP_200_OK)


@api_view(['POST'])
@authentication_classes([])
def initiate_payment(request):
    student_id = request.data.get('student_id')
    fee_category_id = request.data.get('fee_category_id')

    try:
        student = Student.objects.get(id=student_id)
        fee = FeeCategory.objects.get(id=fee_category_id)
    except (Student.DoesNotExist, FeeCategory.DoesNotExist):
        return Response({'error': 'Invalid student or fee category.'}, status=status.HTTP_400_BAD_REQUEST)

    total = fee.total()

    return Response({
        'email': student.email,
        'amount': int(total * 100),  # Paystack expects kobo
        'fee_category_id': fee.id,
        'student_id': student.id,
    }, status=status.HTTP_200_OK)


@api_view(['POST'])
@authentication_classes([])
@permission_classes([AllowAny])
def verify_payment(request):
    import requests as http_requests
    import os

    reference = request.data.get('reference')
    student_id = request.data.get('student_id')
    fee_category_id = request.data.get('fee_category_id')

    secret_key = os.getenv('PAYSTACK_SECRET_KEY')
    headers = {'Authorization': f'Bearer {secret_key}'}
    url = f'https://api.paystack.co/transaction/verify/{reference}'

    res = http_requests.get(url, headers=headers)
    data = res.json()

    if data.get('data', {}).get('status') != 'success':
        return Response({'error': 'Payment verification failed.'}, status=status.HTTP_400_BAD_REQUEST)

    student = Student.objects.get(id=student_id)
    fee = FeeCategory.objects.get(id=fee_category_id)

    payment = Payment.objects.create(
        student=student,
        fee_category=fee,
        amount=fee.base_amount,
        charges=fee.charges,
        reference_id=reference,
        status='Payment Received',
    )

    return Response(PaymentSerializer(payment).data, status=status.HTTP_201_CREATED)


from rest_framework.permissions import AllowAny, IsAuthenticated

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    permission_classes = [AllowAny]  # tighten this in production
    authentication_classes = []
class FeeCategoryViewSet(viewsets.ModelViewSet):
    queryset = FeeCategory.objects.all()
    serializer_class = FeeCategorySerializer
    authentication_classes = []

class PaymentViewSet(viewsets.ModelViewSet):
    serializer_class = PaymentSerializer
    authentication_classes = []
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Payment.objects.all()
        student_id = self.request.query_params.get('student')
        if student_id:
            queryset = queryset.filter(student__id=student_id)
        return queryset
