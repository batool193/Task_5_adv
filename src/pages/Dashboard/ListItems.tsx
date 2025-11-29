import { Row, Col, Card, Button, Form, Pagination } from "react-bootstrap";
import { useLoaderData, useNavigate } from "react-router-dom";
import { useState } from "react";
import type { Item } from "../../interfaces";
import axios from "axios";
import DeleteModal from "../../components/Modal/DeleteModal";

const ListItems = () => {
  const navigate = useNavigate();
  const products = useLoaderData<Array<Item>>();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [modalShow, setModalShow] = useState(false);
  const [productToDelete, setProductToDelete] = useState<number | null>(null);
  const itemsPerPage = 8;
  const fallbackImg = "/default_product.png";

  const handleDelete = (id: number) => {
    axios
      .delete(`https://dashboard-i552.onrender.com/api/items/${id}`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        console.log(res);
        window.location.reload();
      })
      .catch((err) => console.log(err));
  };
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  let pages = [];
  for (let number = 1; number <= totalPages; number++) {
    pages.push(
      <Pagination.Item
        key={number}
        active={number === currentPage}
        onClick={() => handlePageChange(number)}
      >
        {number}
      </Pagination.Item>
    );
  }

  return (
    <>
      {/* Top Bar */}
      <Form.Control
        type="text"
        placeholder="Search product by name"
        value={searchQuery}
        onChange={handleSearch}
        className="mb-4"
      />
      <Button
        onClick={() => navigate("/dashboard/add")}
        variant="warning"
        className="mb-4"
      >
        ADD NEW PRODUCT
      </Button>
      {/* Products */}
      <Row>
        {currentProducts.map((item, index) => (
          <Col key={index} sm={6} md={4} lg={3}>
            <Card
              className="product-card shadow-sm"
              onClick={() => navigate(`/dashboard/show/${item.id}`)}
            >
              <div className="product-image-wrapper">
                <Card.Img
                  variant="top"
                  height={180}
                  src={item.image_url || fallbackImg}
                  onError={(e) => {
                    e.currentTarget.src = fallbackImg;
                  }}
                />
                <div className="product-overlay">
                  <Button
                    variant="warning"
                    className="mb-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/dashboard/edit/${item.id}`);
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    onClick={(e) => {
                      e.stopPropagation();
                      setProductToDelete(item.id);
                      setModalShow(true);
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Pagination */}
      <Pagination className="mt-4">{pages}</Pagination>

      {/* Delete Modal */}
      <DeleteModal
        show={modalShow}
        onHide={() => setModalShow(false)}
        onDelete={() => {
          if (productToDelete) {
            handleDelete(productToDelete); 
          }
        }}
      />
    </>
  );
};

export default ListItems;
