from django.db import models

# Create your models here.
class Song(models.Model):
    title=models.CharField(max_length=100)
    artist=models.CharField(max_length=100)
    album=models.CharField(max_length=100)
    audio_file=models.FileField(upload_to='songs/')
    cover_image=models.ImageField(upload_to='covers/',blank=True)
    created_at=models.DateTimeField(auto_now_add=True)
    updated_at=models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.title
    

    
    