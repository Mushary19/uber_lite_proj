from rest_framework import serializers
from django.db import transaction
from users.models import User
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth import get_user_model

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["email", "password", "confirm_password"]
        extra_kwargs = {"password": {"write_only": True}}

    def validate_email(self, value):
        email = value.lower()

        if User.objects.filter(email=email).exists():
            raise serializers.ValidationError({"error": "Email already taken."})

        return email

    def validate(self, data):
        print(data)
        password1 = data["password"]
        password2 = data["confirm_password"]

        if password1 != password2:
            raise serializers.ValidationError({"error": "Passwords do not match"})

        validate_password(password1)

        return data

    @transaction.atomic
    def create(self, validated_data):
        validated_data.pop("confirm_password")

        user = User.objects.create_user(
            email=validated_data["email"], password=validated_data["password"]
        )

        return user
