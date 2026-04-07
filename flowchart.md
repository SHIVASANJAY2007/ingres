# INGRES System Architecture & Flow

This document outlines the high-level system architecture and data flow for the INGRES platform.

## System Flow Diagram

```mermaid
graph TD
    %% Define Styles
    classDef user fill:#60a5fa,stroke:#1d4ed8,stroke-width:2px,color:#fff;
    classDef frontend fill:#1e293b,stroke:#0ea5e9,stroke-width:2px,color:#fff;
    classDef data fill:#059669,stroke:#047857,stroke-width:2px,color:#fff;
    classDef n8n fill:#ea580c,stroke:#c2410c,stroke-width:2px,color:#fff;

    %% Elements
    User[End User / Policymaker]:::user
    
    subgraph Data Sources
        Telemetry[Digital Water Level Recorders]:::data
        Agencies[State Agencies Data]:::data
        Rainfall[Rainfall & Extraction Data]:::data
    end

    subgraph INGRES Processing Core
        Collect[Data Collection & Ingestion]:::frontend
        Estimate[GEC Scientific Estimation]:::frontend
        GIS[GIS Spatial Mapping]:::frontend
        Classify[Classification: Safe/Critical]:::frontend
    end
    
    subgraph Frontend Application
        Dashboard[Web Dashboard & 3D Visualizer]:::frontend
        AIChatbot[Neural Engine AI Chatbot]:::frontend
    end
    
    subgraph Backend Infrastructure
        n8nWebhook[n8n Webhook Endpoint]:::n8n
        AIAgent[n8n AI Agent / LLM Base]:::n8n
        DataCore[50-Year Hydrological Database]:::data
    end

    %% Data Flow
    Telemetry --> Collect
    Agencies --> Collect
    Rainfall --> Collect
    
    Collect --> Estimate
    Estimate --> GIS
    GIS --> Classify
    Classify --> Dashboard
    
    %% User Interaction Flow
    User --> |Views analytics & metrics| Dashboard
    User --> |Natural Language Query| AIChatbot
    
    %% AI Flow
    AIChatbot --> |POST /webhook/ingres-chat| n8nWebhook
    n8nWebhook --> AIAgent
    AIAgent <--> |Queries historical data| DataCore
    AIAgent --> |Returns JSON Output| n8nWebhook
    n8nWebhook --> |Displays Response| AIChatbot
```
