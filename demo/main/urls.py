from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('login/', views.login, name='login'),
    path('galerie/', views.galerie, name='galerie'),
    path('chatbot/', views.chatbot, name='chatbot'),
    path('loading/', views.loading, name='loading'),
    path('PanouDeIdei/', views.PanouDeIdei, name='PanouDeIdei'),
    path('register/', views.register, name='register'),
    path('universities/', views.universities, name='universities'),
]