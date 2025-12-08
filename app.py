from flask import Flask, render_template, request, jsonify, redirect, url_for
from core.database.database import Database

app = Flask(__name__)
db = Database()

@app.route('/', methods=['GET'])
def index():
    if request.method == 'GET':
        orders = db.get_all_orders()
        if request.args.get('warning'):
            warning = request.args.get('warning')
            return render_template('form.html', orders=orders, warning=warning)
        return render_template('form.html', orders=orders)

@app.route('/product', methods=['GET', 'POST', 'DELETE'])
def product():
    if request.method == 'GET':
        try:
            if 'category' in request.args:
                category = request.args.get('category')
                product = db.get_product_names_by_category(category)
                response = {"product": product}
            elif 'product' in request.args:
                product = request.args.get('product')
                price = db.get_product_price(product)
                response = {"price": price}
            else:
                return jsonify({"error": "Category parameter is required"}), 400
            
            return jsonify(response)
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    if request.method == 'POST':
        try:
            data = request.form.to_dict()
            order_data = {
                'product_date': data['product-date'],
                'customer_name': data['customer-name'],
                'product_name': data['product-name'],
                'product_amount': data['product-amount'],
                'product_total': data['product-total'],
                'product_status': data['product-status'],
                'product_note': data['product-note']
                }
            db.add_order(order_data)
            return redirect(url_for('index', warning="Order placed successfully"))
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    if request.method == 'DELETE':
        try:
            order_id = request.args.get('order_id')
            db.delete_order(order_id)
            return jsonify({"message": "Order deleted successfully"}), 200
        except Exception as e:
            return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5500, debug=True)
