from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    StudentViewSet, FeeCategoryViewSet, PaymentViewSet,
    login_view, initiate_payment, verify_payment
)

router = DefaultRouter()
router.register(r'students', StudentViewSet)
router.register(r'fees', FeeCategoryViewSet)
router.register(r'payments', PaymentViewSet, basename='payment')

urlpatterns = [
    path('login/', login_view),
    path('payment/initiate/', initiate_payment),
    path('payment/verify/', verify_payment),
    path('', include(router.urls)),
]
