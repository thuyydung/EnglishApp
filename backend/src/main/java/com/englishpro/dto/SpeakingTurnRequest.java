package com.englishpro.dto;

public class SpeakingTurnRequest {
    private Long sessionId;
    private String userTranscript;
    private String topic;
    private String persona;

    public SpeakingTurnRequest() {}

    public Long getSessionId() { return sessionId; }
    public void setSessionId(Long sessionId) { this.sessionId = sessionId; }
    public String getUserTranscript() { return userTranscript; }
    public void setUserTranscript(String userTranscript) { this.userTranscript = userTranscript; }
    public String getTopic() { return topic; }
    public void setTopic(String topic) { this.topic = topic; }
    public String getPersona() { return persona; }
    public void setPersona(String persona) { this.persona = persona; }
}
