```mermaid

flowchart TD
  Guard["Vue Router guard<br/>authentication, employer setup, role access"] --> Shell["App.vue / AppLayout<br/>System navigation is route-dependent"]

  subgraph CorePages["Workspace pages and views"]
    Dashboard["Dashboard page / Dashboard view"]
    Welcome["Brand onboarding<br/>BrandWizardView"]
    Jobs["Jobs list<br/>JobsLister"]
    JobStandalone["New / edit job<br/>JobEditorStandalone"]
    Themes["Theme library / template preview<br/>TemplatesLister / TemplatePreview"]
    Analytics["Analytics overview / per-job<br/>Analytics / AnalyticsSingleJob"]
    Company["Company selection / profile<br/>YourCompanies / CompanyProfile"]
    UserProfile["User profile<br/>UserProfile view"]
    ChannelConnect["Partner channel connection<br/>ChannelConnect"]
    Billing["Billing page / Billing view"]
    BillingPlans["BillingSubscriptions / PricingTable"]
    CardPayments["BillingTableCardPayments"]
    CreditUsage["BillingTableTokenUsages"]
    Billing --> BillingPlans
    Billing --> CardPayments
    Billing --> CreditUsage
    SocialPost["Social-post editor<br/>SocialBannerEditor (beta-gated)"]
  end

  Shell --> Dashboard
  Shell --> Welcome
  Shell --> Jobs
  Shell --> JobStandalone
  Shell --> Themes
  Shell --> Analytics
  Shell --> Company
  Shell --> UserProfile
  Shell --> ChannelConnect
  Shell --> Billing
  Shell --> SocialPost
  Shell --> CandidateRoute
  Shell --> BoardRoute

  subgraph LibraryPages["Brand and content library"]
    Library["Library shell"]
    Library --> Logos["LogosLister"]
    Library --> Colors["ColorsLister"]
    Library --> Fonts["FontsLister / upload"]
    Library --> Images["ImagesLister"]
    Library --> Videos["VideosLister"]
    Library --> Social["SocialLister"]
    Library --> Awards["AwardsLister"]
    Library --> Locations["LocationsLister"]
    Library --> Quotes["QuotesLister"]
  end
  Shell --> Library

  subgraph Authoring["Shared candidate-page / job-board authoring flow"]
    CandidateRoute["Candidate lead-page route"]
    BoardRoute["Job-board-post route"]
    ThemeFlow["JobThemeFlow"]
    TemplateSelect["TemplateSelectorSidebar"]
    PageBuilder["PageBuilder"]
    BuilderSidebar["BuilderSidebar"]
    JobEditor["JobEditor"]
    WritingCoach["WritingCoach"]
    JobDetails["JobDetails"]
    Previewer["PagePreviewer"]
    SharePreview["SharePreviewDialog"]
    Validation["ValidationErrorDialog"]

    CandidateRoute --> ThemeFlow
    BoardRoute --> ThemeFlow
    ThemeFlow --> TemplateSelect
    ThemeFlow --> PageBuilder
    ThemeFlow --> JobEditor
    ThemeFlow --> Previewer
    ThemeFlow --> SharePreview
    ThemeFlow --> Validation
    PageBuilder --> BuilderSidebar
    JobEditor --> WritingCoach
    JobEditor --> JobDetails
  end
  JobStandalone --> JobEditor

  ThemeFlow -->|publish| CandidateDistribution["Candidate-page distribution<br/>JobDistributorLandingPage"]
  ThemeFlow -->|distribute| BoardDistribution["Job-board distribution<br/>JobDistributorPartnerSite"]
  CandidateDistribution --> CandidateTools["LandingPageChannels /<br/>SocialPostPreviewDownloadLister /<br/>DistributorCampaignTracking / SingleJobAnalytics"]
  BoardDistribution --> BoardTools["PartnerSiteChannels / SingleJobAnalytics"]

  classDef route fill:#e8f0fe,stroke:#1a73e8,color:#102a43;
  classDef view fill:#f3f4f6,stroke:#5f6368,color:#202124;
  classDef component fill:#e6f4ea,stroke:#188038,color:#123524;
  classDef guard fill:#fff4d6,stroke:#d69e00,color:#3c2f00;
  class Guard guard;
  class Shell,ThemeFlow,CandidateDistribution,BoardDistribution view;
  class Dashboard,Welcome,Jobs,JobStandalone,Themes,Analytics,Company,UserProfile,ChannelConnect,Billing,SocialPost,CandidateRoute,BoardRoute route;
  class Library,Logos,Colors,Fonts,Images,Videos,Social,Awards,Locations,Quotes,BillingPlans,CardPayments,CreditUsage,TemplateSelect,PageBuilder,BuilderSidebar,JobEditor,WritingCoach,JobDetails,Previewer,SharePreview,Validation,CandidateTools,BoardTools component;

```
