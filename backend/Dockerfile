FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN python manage.py collectstatic --no-input

EXPOSE 8000

# COPY ./django-entrypoint.sh /
# COPY ./celery-entrypoint.sh /
# COPY ./celery-beat-entrypoint.sh /

# CMD [ "python", 'manage.py', 'runserver' ]