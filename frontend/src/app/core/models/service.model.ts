export interface AppFeature {
    icon: string;
    title: string;
    desc: string;
}

export interface ProductProblem {
    icon: string;
    text: string;
}

export interface ProductFeature {
    icon: string;
    title: string;
    desc: string;
    color: string;
}

export interface ProductDeliverable {
    icon: string;
    title: string;
    desc: string;
}

export interface SectorItem {
    icon: string;
    sector: string;
    items: string[];
}

export interface Modality {
    icon: string;
    color: string;
    badge: string;
    title: string;
    desc: string;
}
 
export interface ProductCTA {
    title: string;
    description: string;
    note?: string;
}

export interface FaqItem {
    question: string;
    answer: string;
}

export interface FloatWord {
    t: string; // top percentage
    l: string; // left percentage
    w: string; // word
}

export interface ServiceDetail {
    id: string;             
    title: string;          
    shortTitle: string;     
    thumbnailImage: string; 
    cardSummary: string;    
    
    // Header Info
    bcPaths: string;        
    kicker: string;         
    badgeCat: string;       
    badgeNorms: string;     
    mainTitleHtml: string;  
    heroSubtitleHtml: string;
    pills: string[];        
    floatWords: FloatWord[];
    
    // Quick Answer
    quickAnswer: string;
    
    // Objectives
    objectiveText: string;
    
    // Custom product fields for new templates
    problems?: ProductProblem[];
    problemRootCause?: string;
    features?: ProductFeature[];
    deliverables?: ProductDeliverable[];

    // Applications
    applications: AppFeature[];
    
    // Technologies & Norms
    techTools: string[];
    normTags: string[];
    
    // Sectors
    sectors: SectorItem[];
    
    // Modalities
    modalities: Modality[];
    
    // Why Us
    whyUsText: string;
    
    // FAQs
    faqs: FaqItem[];
    
    // Call to Action
    cta?: ProductCTA;
}
