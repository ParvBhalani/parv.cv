# AI Interview Portal

An AI-powered automated interview generation and analysis system designed to help candidates prepare for technical interviews.

## Features

- **Automated Question Generation**: Generate customized interview questions based on job role and experience level
- **Multiple Difficulty Levels**: Questions tailored for Fresher, 1-2 Years, 2-5 Years, and 5+ Years experience
- **Answer Submission**: Submit and store interview answers
- **AI Analysis**: Intelligent feedback on answers with scoring
- **Performance Metrics**: Track answered questions and average score
- **Detailed Feedback**: Question-wise analysis and suggestions for improvement

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express
- **AI/ML**: Python, NLP Libraries
- **Database**: MongoDB (optional)

## How to Use

1. Open `index.html` in your web browser
2. Select a job role/position (e.g., Software Developer, Data Scientist)
3. Choose your experience level
4. Click "Generate Interview Questions"
5. Answer the generated questions
6. Submit your answers for AI-powered analysis
7. Review feedback and scores

## Interview Question Categories

- **Technical Questions**: Covering programming concepts, system design, and problem-solving
- **Behavioral Questions**: About your work experience and approach to challenges
- **Role-Specific**: Tailored to the selected job position

## Scoring System

- **60-100%**: Score range based on answer quality
- **Overall Assessment**: Combined score across all questions
- **Feedback Tips**: Personalized suggestions for improvement

## API Integration (Future)

The portal can be integrated with:
- OpenAI API for advanced question generation
- Google Cloud Natural Language API for answer analysis
- Custom ML models for skill assessment

## Project Structure

```
ai-interview-portal/
├── index.html          # Main portal interface
├── README.md           # This file
├── api/                # Backend API endpoints
├── models/             # AI/ML models for analysis
└── assets/             # Images and resources
```

## Future Enhancements

- Video interview support with recording
- Real-time interview tracking
- Comparison with industry benchmarks
- Resume integration for role matching
- Live interviewer simulation
- Mobile app version
- Interview result export

## License

MIT License