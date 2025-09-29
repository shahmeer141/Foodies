"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { Container, Row, Col, Form, Button, Spinner } from "react-bootstrap"
import Restaurants from "../components/Restaurants"
import { GeneralAPI } from "@/axiosConfig"
import "../styles/style.css"

function SearchRestaurantPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("query")
  const [searchInput, setSearchInput] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [ManualLoading, setManualLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (query) {
      setSearchInput(query)
    }
  }, [query])

  const { data: restaurants, isLoading, isError } = useQuery({
    queryKey: ["search-restaurants", query],
    queryFn: () => GeneralAPI.handleRestaurantSearch(query),
    enabled: !!query && query.length >= 3,
    refetchOnWindowFocus: false,
  })

  const handleSearchSubmit = async (e) => {
    e.preventDefault()

    if (!searchInput.trim() || searchInput.trim() === query) return
    setIsSearching(true)

    if (searchInput.trim().length < 3) {
      setManualLoading(true)
      setTimeout(() => {
        setManualLoading(false)
        setIsSearching(false)
        router.push(`/restaurants?query=${encodeURIComponent(searchInput.trim())}`)
      }, 700)
    } else {
      router.push(`/restaurants?query=${encodeURIComponent(searchInput.trim())}`)
      setTimeout(() => setIsSearching(false), 800)
    }
  }
  const showLoading = () => {
    if (ManualLoading) return true
    if (query?.length >= 3) return isLoading
    return false
  }

  return (
    <div className="main-restaurants-layout">
      <Container className="py-4">
        <Row className="mb-4">
          <Col>
            <h2 className="mb-3">
              Showing results for : <em>{query}</em>
            </h2>
            <div>
              <Form onSubmit={handleSearchSubmit}>
                <Row className="align-items-end">
                  <Col md={8} lg={6}>
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder="Enter different restaurant name or location..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        className="search-input"
                        disabled={isSearching}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4} lg={3}>
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={!searchInput.trim() || isSearching || searchInput.trim() === query}
                      className="search-btn w-100"
                    >
                      {isSearching ? (
                        <>
                          <Spinner size="sm" animation="border" className="me-2" />
                          Searching...
                        </>
                      ) : (
                        <>Search</>
                      )}
                    </Button>
                  </Col>
                </Row>
              </Form>
            </div>
          </Col>
        </Row>

        {isError ? (
          <div className="alert alert-danger">Failed to load restaurants. Please try again.</div>
        ) : (
          <>
            <Restaurants
              restaurants={query?.length >= 3 ? restaurants || [] : { items: [] }}
              isLoading={showLoading()}
            />
          </>
        )}
      </Container>
    </div>
  )
}

export default SearchRestaurantPage