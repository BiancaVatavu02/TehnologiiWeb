from django.shortcuts import render
from django.http import HttpResponse

def home(request):
    return render(request, 'HTML/home.html')

def login(request):
    return render(request, 'HTML/login.html')

def galerie(request):
    return render(request, 'HTML/galerie.html')

def chatbot(request):
    return render(request, 'HTML/chatbot.html')

def loading(request):
    return render(request, 'HTML/loading.html')

def PanouDeIdei(request):
    return render(request, 'HTML/PanouDeIdei.html')

def register(request):
    return render(request, 'HTML/register.html')

def universities(request):
    return render(request, 'HTML/universities.html')

# Create your views here.
