from core.database.base_db import BaseDB

class Database(BaseDB):
    @BaseDB.db_operation
    def get_product_names_by_category(self, cur, category):
        cur.execute("SELECT product FROM commodity WHERE category=?", (category,))
        return cur.fetchall()

    @BaseDB.db_operation
    def get_product_price(self, cur, product):
        cur.execute("SELECT price FROM commodity WHERE product=?", (product,))
        price = cur.fetchone()
        return price[0] if price else None

    @BaseDB.db_operation
    def add_order(self, cur, order_data):
        cur.execute(
            "INSERT INTO order_list VALUES (?,?,?,?,?,?,?,?)",
            (
                self.generate_order_id(),
                order_data['product_date'],
                order_data['customer_name'],
                order_data['product_name'],
                order_data['product_amount'],
                order_data['product_total'],
                order_data['product_status'],
                order_data['product_note']
            )
        )
        return True

    @BaseDB.db_operation
    def get_all_orders(self, cur):
        cur.execute("SELECT * FROM order_list")
        orders = cur.fetchall()
        result = []
        for order in orders:
            cur.execute("SELECT price FROM commodity WHERE product=?", (order[3],))
            price = cur.fetchone()[0]
            order = list(order)
            order.insert(4, price)
            result.append(order)
        return result

    @BaseDB.db_operation
    def delete_order(self, cur, order_id):
        cur.execute("DELETE FROM order_list WHERE order_id=?", (order_id,))
        return True
