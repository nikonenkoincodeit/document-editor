import json
import os
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})


@app.route('/api/request')
def get_json_for_pdf():
    # Set up the directory where JSON files are stored
    data_dir = os.path.join(os.getcwd(), 'data/init')

    # Get the PDF name from the request arguments
    pdf_name = request.args.get('pdf_name')

    if pdf_name is None:
        return jsonify({'error': 'pdf_name parameter is required'}), 400

    # Convert the PDF file name to lowercase and remove the '.pdf' extension
    file_name = pdf_name.lower().replace('.pdf', '')

    # Iterate over files in the data directory to find the matching JSON file
    for file in os.listdir(data_dir):
        if file.endswith('.json') and file.startswith(file_name):
            with open(data_dir+'/'+file, 'r') as json_file:
                json_content = json.load(json_file)
            return json_content

    # If no matching JSON file is found, return "FileNotFound"
    return jsonify({'error': 'FileNotFound'}), 404


@app.route('/api/files', methods=['GET'])
def get_all_files():
    data_dir = os.path.abspath(os.path.join(os.getcwd(), '../frontend_redesigned/public/pdf_files'))
    print(f"Accessing directory: {data_dir}")
    try:
        files = os.listdir(data_dir)
        file_objects = [{"id": idx + 1, "filename": file} for idx, file in enumerate(files)]
        return jsonify({"files": file_objects})
    except FileNotFoundError:
        return jsonify({"error": "Ordner nicht gefunden"}), 404


@app.route('/api/upload-json', methods=['POST'])
def receive_answer():
    data_dir = os.path.join(os.getcwd(), 'data/edited')
    if not os.path.exists(data_dir):
        os.makedirs(data_dir)

    json_data = request.get_json()

    if json_data is None:
        return jsonify({"error": "Invalid JSON"}), 400

    file_name = request.args.get('file_name', 'default.json').lower()  # default name if not provided
    if not file_name.endswith('.json'):
        file_name += '.json'

    file_path = os.path.join(data_dir, file_name)

    try:
        with open(file_path, 'w') as json_file:
            json.dump(json_data, json_file, indent=4)
            print(json_data)
        return jsonify({"message": f"Ihr Angebot wurde erfolgreich übermittelt."}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='localhost', port=4999)