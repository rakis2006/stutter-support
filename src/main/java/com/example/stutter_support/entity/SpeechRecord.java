package com.example.stutter_support.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "speech_records")
public class SpeechRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private LocalDate date;

    private int severity;

    private String situation;

    @Column(length = 1000)
    private String memo;

    private LocalDateTime createdAt;

    public SpeechRecord() {}

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
    }

    // ===== Getter =====

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public LocalDate getDate() {
        return date;
    }

    public int getSeverity() {
        return severity;
    }

    public String getSituation() {
        return situation;
    }

    public String getMemo() {
        return memo;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    // ===== Setter =====

    public void setId(Long id) {
        this.id = id;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public void setSeverity(int severity) {
        this.severity = severity;
    }

    public void setSituation(String situation) {
        this.situation = situation;
    }

    public void setMemo(String memo) {
        this.memo = memo;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}