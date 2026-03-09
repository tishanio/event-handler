package com.example.eventmanagement.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.eventmanagement.exception.ResourceNotFoundException;
import com.example.eventmanagement.model.Event;
import com.example.eventmanagement.repository.EventRepository;

@Service
public class EventService {

    private final EventRepository repository;

    public EventService(EventRepository repository) {
        this.repository = repository;
    }

    public List<Event> findAll() {
        return repository.findAll();
    }

    public Event findById(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Event not found with id " + id));
    }

    public Event create(Event event) {
        event.updateStatus();
        return repository.save(event);
    }

    public Event update(Long id, Event incoming) {
        Event existing = findById(id);
        existing.setName(incoming.getName());
        existing.setDescription(incoming.getDescription());
        existing.setEventDate(incoming.getEventDate());
        existing.setLocation(incoming.getLocation());
        existing.setMaxParticipants(incoming.getMaxParticipants());
        existing.updateStatus();
        return repository.save(existing);
    }

    public void delete(Long id) {
        Event existing = findById(id);
        repository.delete(existing);
    }

    public List<Event> searchByName(String name) {
        return repository.findByNameContainingIgnoreCase(name);
    }

    public List<Event> filterByStatus(String status) {
        return repository.findByStatusIgnoreCase(status);
    }

    public Event registerParticipant(Long id) {
        Event ev = findById(id);
        if (ev.getRegisteredCount() >= ev.getMaxParticipants()) {
            throw new IllegalStateException("Event is full");
        }
        ev.setRegisteredCount(ev.getRegisteredCount() + 1);
        return repository.save(ev);
    }

}
