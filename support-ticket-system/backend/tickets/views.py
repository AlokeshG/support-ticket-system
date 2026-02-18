from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Count
from django.utils.timezone import now
from django.db.models.functions import TruncDate
from .models import Ticket
from .serializers import TicketSerializer
from .llm import classify_ticket

class TicketViewSet(viewsets.ModelViewSet):
    queryset = Ticket.objects.all()
    serializer_class = TicketSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get('category')
        priority = self.request.query_params.get('priority')
        status = self.request.query_params.get('status')
        search = self.request.query_params.get('search')

        if category:
            qs = qs.filter(category=category)
        if priority:
            qs = qs.filter(priority=priority)
        if status:
            qs = qs.filter(status=status)
        if search:
            qs = qs.filter(title__icontains=search) | qs.filter(description__icontains=search)

        return qs

@api_view(['GET'])
def stats(request):
    total = Ticket.objects.count()
    open_count = Ticket.objects.filter(status='open').count()

    daily = Ticket.objects.annotate(day=TruncDate('created_at')) \
        .values('day') \
        .annotate(count=Count('id'))

    avg_per_day = sum(d['count'] for d in daily) / len(daily) if daily else 0

    priority_breakdown = dict(
        Ticket.objects.values('priority')
        .annotate(count=Count('id'))
        .values_list('priority', 'count')
    )

    category_breakdown = dict(
        Ticket.objects.values('category')
        .annotate(count=Count('id'))
        .values_list('category', 'count')
    )

    return Response({
        "total_tickets": total,
        "open_tickets": open_count,
        "avg_tickets_per_day": avg_per_day,
        "priority_breakdown": priority_breakdown,
        "category_breakdown": category_breakdown
    })

@api_view(['POST'])
def classify(request):
    description = request.data.get("description")
    result = classify_ticket(description)
    if result:
        return Response({
            "suggested_category": result["category"],
            "suggested_priority": result["priority"]
        })
    return Response({})