from fastapi import FastAPI
from pydantic import BaseModel
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

app = FastAPI()

# Sample dataset
train_data = [
    "Win a free iPhone now",
    "Click here for exclusive deals",
    "Meeting scheduled for 10 AM tomorrow",
    "Project update and next steps",
    "Congratulations! You've won a lottery",
    "Please review the attached document",
    "Earn 5000 dollars from home",
    "Lunch today at 1 PM?"
]
train_labels = [
    "spam", 
    "spam", 
    "not spam", 
    "not spam", 
    "spam", 
    "not spam", 
    "spam", 
    "not spam"
]

# Simple training pipeline
vectorizer = CountVectorizer()
X_train = vectorizer.fit_transform(train_data)
model = MultinomialNB()
model.fit(X_train, train_labels)

class EmailInput(BaseModel):
    text: str

@app.post("/predict")
def predict_spam(email: EmailInput):
    if not email.text.strip():
        return {"prediction": "not spam"}
        
    X_test = vectorizer.transform([email.text])
    prediction = model.predict(X_test)[0]
    return {"prediction": prediction}

@app.get("/health")
def health_check():
    return {"status": "ok"}
