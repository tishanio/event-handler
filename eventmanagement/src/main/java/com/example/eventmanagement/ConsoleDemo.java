package com.example.eventmanagement;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class ConsoleDemo implements CommandLineRunner {

    @Override
    public void run(String... args) throws Exception {
        System.out.println("Console demo: building a small in-memory events list");
        List<String> events = new ArrayList<>();
        events.add("Quarterly Meeting");
        events.add("Team Offsite");
        events.add("Product Launch");

        Map<String, Integer> registrations = new HashMap<>();
        registrations.put(events.get(0), 10);
        registrations.put(events.get(1), 5);

        System.out.println("Events: " + events);
        System.out.println("Registrations map: " + registrations);
    }

}
