import React, { useEffect, useState } from 'react'
import { Footer, Navbar, ProductCard } from "../components"
import Skeleton from "react-loading-skeleton";

const OPENAI_API_KEY = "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";

const Products = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [smartQuery, setSmartQuery] = useState("");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getProduct = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    getProduct();
  }, []);

  const handleSmartSearch = async () => {
    if (!smartQuery.trim()) return;
    setIsLoading(true);

    const prompt = `
      You are given a list of products in JSON.
      Each product has: title, description, price, rating, category.
      User query: "${smartQuery}".
      Return a JSON array of matching product IDs only.

      Products:
      ${JSON.stringify(products)}
    `;

    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          temperature: 0,
        }),
      });

      const data = await res.json();
      const content = data.choices[0].message.content;
      const cleanedContent = content.replace(/```json\n|\n```/g, '');
      const ids = JSON.parse(cleanedContent);
      const result = products.filter((p) => ids.includes(p.id));

      setProducts(result);
    } catch (err) {
      console.error("Smart Search Error:", err);
    } finally {
      setIsLoading(false);
    }
  }

  const Loader = () => {
    return (
      <>
        <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
          <Skeleton height={588} />
        </div>
        <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
          <Skeleton height={588} />
        </div>
        <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
          <Skeleton height={588} />
        </div>
        <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
          <Skeleton height={588} />
        </div>
        <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
          <Skeleton height={588} />
        </div>
        <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
          <Skeleton height={588} />
        </div>
      </>
    );
  };

  return (
    <>
      <Navbar />
      <div className="container my-3 py-3">
        <div className="input-group mb-4">
          <input
            type="text"
            placeholder="Show me running shoes under $100 with good reviews"
            value={smartQuery}
            onChange={(e) => setSmartQuery(e.target.value)}
            className="form-control"
            style={{width: "400px"}}
          />
          <div className="input-group-append">
            <button className="input-group-text" onClick={handleSmartSearch}>Smart Search</button>
          </div>
        </div>

        <div className="row justify-content-center">
          {isLoading ? <Loader/> : products.map(product => <ProductCard key={product.id} product={product}/>)}
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default Products
