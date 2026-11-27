package com.englishpro.dto;

public class SpeakingTurnResponse {
    private int turnNumber;
    private String userTranscript;
    private String aiResponseText;
    private String grammarCorrections;
    private String betterPhrasing;
    private double pronunciationScore;
    private double currentBandScore;

    public SpeakingTurnResponse() {}

    public SpeakingTurnResponse(int turnNumber, String userTranscript, String aiResponseText, 
                                String grammarCorrections, String betterPhrasing, 
                                double pronunciationScore, double currentBandScore) {
        this.turnNumber = turnNumber;
        this.userTranscript = userTranscript;
        this.aiResponseText = aiResponseText;
        this.grammarCorrections = grammarCorrections;
        this.betterPhrasing = betterPhrasing;
        this.pronunciationScore = pronunciationScore;
        this.currentBandScore = currentBandScore;
    }

    public int getTurnNumber() { return turnNumber; }
    public void setTurnNumber(int turnNumber) { this.turnNumber = turnNumber; }
    public String getUserTranscript() { return userTranscript; }
    public void setUserTranscript(String userTranscript) { this.userTranscript = userTranscript; }
    public String getAiResponseText() { return aiResponseText; }
    public void setAiResponseText(String aiResponseText) { this.aiResponseText = aiResponseText; }
    public String getGrammarCorrections() { return grammarCorrections; }
    public void setGrammarCorrections(String grammarCorrections) { this.grammarCorrections = grammarCorrections; }
    public String getBetterPhrasing() { return betterPhrasing; }
    public void setBetterPhrasing(String betterPhrasing) { this.betterPhrasing = betterPhrasing; }
    public double getPronunciationScore() { return pronunciationScore; }
    public void setPronunciationScore(double pronunciationScore) { this.pronunciationScore = pronunciationScore; }
    public double getCurrentBandScore() { return currentBandScore; }
    public void setCurrentBandScore(double currentBandScore) { this.currentBandScore = currentBandScore; }
}
