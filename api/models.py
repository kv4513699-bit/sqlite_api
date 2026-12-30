from django.db import models
class Employee(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    city = models.CharField(max_length=100)
    def __str__(self): return self.name

class Product(models.Model):
    name = models.CharField(max_length=100)
    price = models.IntegerField()
    img = models.CharField(max_length=10, default="🛍️")
    def __str__(self): return self.name
