#had to put this in the document in order to show how the actual form works 
#As you can see it connects to the google cloud SQL server and submits the form
#This would normally run in google app engine
#I had to turn off the google cloud services so I do not get charged more

from flask import Flask, request, jsonify, redirect 
from google.cloud.sql.connector import Connector 
import pymysql  # PostgreSQL; use pymysql for MySQL 
import json 
 
app = Flask(__name__) 
connector = Connector() 
 
@app.route('/submit', methods=['POST']) 
def submit_quiz(): 
    try: 
        # Extract specific form fields with validation 
        q1 = int(request.form.get('q1', 0)) 
        q2 = int(request.form.get('q2', 0))  
        q3 = int(request.form.get('q3', 0)) 
        q4 = request.form.get('q4', '').strip() 
        q5 = request.form.get('q5', '').strip()
        
        # Connect to Cloud SQL (REPLACE WITH YOUR INSTANCE CONNECTION NAME)
        conn = connector.connect(
            'instructor-website:us-central1:log-instructor-quiz',
            'pymysql',  # 'pymysql' for MySQL
            user='bpp123456789',
            password='kj_K9^xTgOTp[UyN',
            db='quiz_responses'
        )
        
        cursor = conn.cursor()
        cursor.execute(
            'INSERT INTO quiz_responses (q1, q2, q3, q4, q5) VALUES (%s, %s, %s, %s, %s)',
            (q1, q2, q3, q4, q5)
        )
        conn.commit()
        
        cursor.close()
        conn.close()
        
        return redirect("https://slfr97.csb.app/index.html")
        
    except ValueError:
        return jsonify({'error': 'Invalid numeric input for q1, q2, or q3'}), 400
    except Exception as e:
        print("ERROR in /submit:", e, flush=True)
        return jsonify({'error': 'Submission failed'}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080)
