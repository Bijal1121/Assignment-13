import React, { Component } from 'react'
import Filters from './Filters'
import ProductTable from './ProductTable'
import ProductForm from './ProductForm'

class Products extends Component {
    constructor(props) {
        super(props)
        this.state = {
            filterText: '',
            products: {}
        }
        this.handleFilter = this.handleFilter.bind(this)
        this.handleDestroy = this.handleDestroy.bind(this)
        this.handleSave = this.handleSave.bind(this)
    }

    handleFilter(filterInput) {
        this.setState(filterInput)
    }

    handleSave(product) {
        // Assign new ID if needed
        if (!product.id) {
            product.id = new Date().getTime();
        }

        // Build request body in the backend format
        const body = {
            id: product.id,
            product: {
                productid: product.id,
                category: product.category,
                price: Number(product.price),
                name: product.name,
                instock: true
            }
        };

        // Send POST request to backend
        fetch("http://localhost:3001/product/create", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body)
        })
            .then(res => res.json())
            .then(() => {
                // Refresh product list by calling GET again
                return fetch("http://localhost:3001/product/get");
            })
            .then(res => res.json())
            .then(data => {
                let productsObj = {};

                data.forEach(item => {
                    productsObj[item.id] = {
                        id: item.id,
                        category: item.product.category,
                        price: item.product.price,
                        name: item.product.name,
                        instock: item.product.instock
                    };
                });

                this.setState({ products: productsObj });
            })
            .catch(err => console.error("Error saving product:", err));
    }


    handleDestroy(productId) {
        fetch(`http://localhost:3001/product/delete/${productId}`, {
            method: "DELETE"
        })
            .then(res => res.json())
            .then(() => {
                // Refresh product list from backend
                return fetch("http://localhost:3001/product/get");
            })
            .then(res => res.json())
            .then(data => {
                let productsObj = {};

                data.forEach(item => {
                    productsObj[item.id] = {
                        id: item.id,
                        category: item.product.category,
                        price: item.product.price,
                        name: item.product.name,
                        instock: item.product.instock
                    };
                });

                this.setState({ products: productsObj });
            })
            .catch(err => console.error("Error deleting product:", err));
    }


    render () {
        return (
            <div>
                <h1>My Inventory</h1>
                <Filters 
                    onFilter={this.handleFilter}></Filters>
                <ProductTable 
                    products={this.state.products}
                    filterText={this.state.filterText}
                    onDestroy={this.handleDestroy}></ProductTable>
                <ProductForm
                    onSave={this.handleSave}></ProductForm>
            </div>
        )
    }

    componentDidMount() {
    fetch("http://localhost:3001/product/get")
        .then(res => res.json())
        .then(data => {
            let productsObj = {};

            data.forEach(item => {
                // The backend returns { id: 1, product: {...} }
                productsObj[item.id] = {
                    id: item.id,
                    category: item.product.category,
                    price: item.product.price,
                    name: item.product.name,
                    instock: item.product.instock
                };
            });

            this.setState({ products: productsObj });
        })
        .catch(err => console.error("Error fetching products:", err));
    }
}

export default Products