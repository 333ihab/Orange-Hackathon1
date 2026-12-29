# Takhassossi MVP QA Report

Date: 29 December 2026

## Automated and browser checks

| Area | Result |
|---|---|
| JavaScript syntax | Pass |
| Local JSON datasets | Pass |
| Production dependency audit | Pass |
| Student profile creation | Pass |
| Profile persistence in localStorage | Pass |
| Three recommendation cards | Pass |
| Major search and filtering | Pass |
| Major details and comparison | Pass |
| Student reviews and filtering | Pass |
| Report reason modal | Pass |
| Moderator dashboard | Pass |
| Hide/report status persistence | Pass |
| Demo chatbot clarification scenarios | Pass |
| Chat history persistence | Pass |
| AI API failure fallback | Pass after returning a demo fallback |
| Gemini live provider | Pass through REST and browser chat |
| PDF export library | Pass |
| Desktop screenshots | Captured |
| Mobile viewport check | No right-side element overflow; horizontal overflow protection added |

## Scenario validation

1. A new student opens Dashboard with an empty profile.
2. The profile questionnaire validates required values and saves all steps.
3. Explore Majors returns three ranked, rule-based recommendations.
4. Major details and comparison remain accessible from local JSON.
5. Student testimonials are clearly labeled as simulated data.
6. Reporting requires a reason and stores a timestamp, pathway and details.
7. The moderator dashboard supports Pending, Reviewed and Rejected states.
8. Hiding a testimonial removes it from the public list and persists the hidden state.
9. The ambiguous salary question triggers clarification questions before recommendation.
10. The missing-school scenario asks for level, field, grades and location constraints.
11. The personalized demo response uses saved grades and interests.
12. PDF export uses saved profile data and rule-based recommendations.

## Known limitations

- localStorage is browser-local and not production-secure.
- Moderator actions are simulated with no authentication or server authority.
- Compatibility scores are illustrative and not admission probabilities.
- Institution and admission information can change and must be verified.
- AI mode requires a valid server-side API key and is not needed for demonstrations.
- PDF download behavior may vary slightly across browsers; printing is the offline fallback.

## Presentation screenshots

- [Dashboard](/C:/Users/Justk/OneDrive/Desktop/projects/Educ/code/screenshots/dashboard.png)
- [Profile](/C:/Users/Justk/OneDrive/Desktop/projects/Educ/code/screenshots/profile.png)
- [Majors](/C:/Users/Justk/OneDrive/Desktop/projects/Educ/code/screenshots/majors.png)
- [Student Reviews](/C:/Users/Justk/OneDrive/Desktop/projects/Educ/code/screenshots/reviews.png)
- [Chatbot](/C:/Users/Justk/OneDrive/Desktop/projects/Educ/code/screenshots/orientation.png)
- [Roadmap](/C:/Users/Justk/OneDrive/Desktop/projects/Educ/code/screenshots/roadmap.png)
- [Mobile Profile](/C:/Users/Justk/OneDrive/Desktop/projects/Educ/code/screenshots/profile-mobile.png)
