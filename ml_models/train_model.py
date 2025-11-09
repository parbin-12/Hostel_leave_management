import pandas as pd
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import LabelEncoder, MinMaxScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import joblib


data = pd.read_csv("leaves.csv")
print("Before encoding")
print(data.isnull().sum())


le_app = LabelEncoder()
le_type = LabelEncoder()
scaler = MinMaxScaler()
model = LogisticRegression()


data["leave_type"] = data["leave_type"].astype(str).str.lower().str.strip()

numeric_cols = ["leave_type","duration", "attendance_percentage", "previous_leaves"]


data["approval_status"] = le_app.fit_transform(data["approval_status"])
data["leave_type"] = le_type.fit_transform(data["leave_type"])
data[numeric_cols] = scaler.fit_transform(data[numeric_cols])

print("\nAfter cleaning:")
print(data.head())


X = data[["leave_type", "duration", "attendance_percentage", "previous_leaves"]]
y = data["approval_status"]


X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)


model.fit(X_train, y_train)
y_pred = model.predict(X_test)


print("\nModel Evaluation:")
print("Accuracy:", accuracy_score(y_test, y_pred))
print("\nClassification Report:\n", classification_report(y_test, y_pred))

#Save models
joblib.dump(model, "leave_model.pkl")
joblib.dump(le_type, "le_type.pkl")
joblib.dump(le_app, "le_app.pkl")
joblib.dump(scaler, "scaler.pkl")

print("\nModel, encoders, and scaler saved successfully!")
