package com.example.demo.seeder;

import com.example.demo.model.Facility;
import com.example.demo.repository.FacilityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final FacilityRepository facilityRepository;

    @Autowired
    public DatabaseSeeder(FacilityRepository facilityRepository) {
        this.facilityRepository = facilityRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (facilityRepository.count() == 0) {
            System.out.println("Seeding initial facilities...");
            
            Facility f1 = new Facility("Main Lecture Hall", "Lecture Hall", "Available", 150);
            Facility f2 = new Facility("Advanced Computer Lab", "Computer Lab", "Booked", 40);
            Facility f3 = new Facility("Sony 4K Projector", "Projector", "Available", null);
            
            facilityRepository.save(f1);
            facilityRepository.save(f2);
            facilityRepository.save(f3);
            
            System.out.println("Database seeding completed!");
        }
    }
}
