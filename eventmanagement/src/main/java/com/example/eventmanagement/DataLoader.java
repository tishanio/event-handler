package com.example.eventmanagement;

import java.time.LocalDate;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.example.eventmanagement.model.Event;
import com.example.eventmanagement.repository.EventRepository;

@Component
public class DataLoader implements CommandLineRunner {

    private final EventRepository repository;

    public DataLoader(EventRepository repository) {
        this.repository = repository;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
    if (repository.count() == 0) {
            Event e1 = new Event();
            e1.setName("Annual Meet");
            e1.setDescription("Annual corporate meeting");
            e1.setEventDate(LocalDate.of(2026, 4, 20));
            e1.setLocation("Auditorium");
            e1.setMaxParticipants(100);

            Event e2 = new Event();
            e2.setName("Retrospective");
            e2.setDescription("Sprint retrospective");
            e2.setEventDate(LocalDate.of(2025, 3, 1));
            e2.setLocation("Conference Room");
            e2.setMaxParticipants(30);
            e2.setRegisteredCount(5);

            repository.save(e1);
            repository.save(e2);

            System.out.println("Seeded sample events (2)");
        }
    }

}
