import "../assets/css/DonateNow.css";
import "../assets/css/FormStyles.css";

import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card, Dropdown } from "react-bootstrap";

export default function DonateNow() {
    const [amount, setAmount] = useState("");
    const [otherAmount, setOtherAmount] = useState("");
    const [selectedContribution, setSelectedContribution] = useState("Contribute for Education");

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: "",
        dob: "",
        country: "",
        state: "",
        city: "",
        address: "",
        pincode: "",
        agree: false,
    });

    const [errors, setErrors] = useState({});
    const amountOptions = [1500, 3000, 6000, 12000];

    const contributionOptions = [
        "Contribute for Education",
        "Contribute for Women Empowerment",
        "Contribute for Disaster Relief",
        "Contribute for Healthcare"
    ];

    function handleAmountChange(value) {
        setAmount(value);
        setOtherAmount("");
    }

    function handleChange(e) {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    }

    function validate() {
        const errs = {};
        const chosen = amount || otherAmount;
        if (!chosen) errs.amount = "Please select or enter amount";
        if (!form.fullName.trim()) errs.fullName = "Full Name required";
        if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Valid email required";
        if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) errs.phone = "Valid phone required";
        if (!form.pincode.trim()) errs.pincode = "Pincode required";
        if (!form.agree) errs.agree = "You must agree to continue";
        return errs;
    }

    const onSubmit = async (e) => {
        e.preventDefault();

        const errs = validate();
        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            return;
        }

        const payload = {
            fullName: form.fullName,
            email: form.email,
            phone: form.phone,
            dob: form.dob,
            country: form.country,
            state: form.state,
            city: form.city,
            address: form.address,
            pincode: form.pincode,

            amount: Number(amount || otherAmount),

            contributionFor: selectedContribution,
            campaign: selectedContribution,

            paymentMode: "Online"
        };

        try {
            const res = await fetch("http://localhost:8080/api/donateMoney", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                alert("Thank you! Donation submitted successfully.");

                setForm({
                    fullName: "",
                    email: "",
                    phone: "",
                    dob: "",
                    country: "",
                    state: "",
                    city: "",
                    address: "",
                    pincode: "",
                    agree: false,
                });

                setAmount("");
                setOtherAmount("");
                setSelectedContribution("Contribute for Education");
            } else {
                alert("Error submitting donation.");
            }
        } catch (err) {
            console.error("Donation error:", err);
            alert("Server error while submitting donation.");
        }
    };

    return (
        <>
            {/* ⭐ INTERNAL CSS LIKE LOGIN & SIGNUP */}
            <style>
{`
   body {
    margin: 0;
    padding: 0;
    background: linear-gradient(
        to bottom right,
        #e8f1ff,
        #f7faff
    );
    backdrop-filter: blur(6px);
}

.donate-page {
    min-height: 90vh;
    display: flex;
    justify-content: center;
    align-items: center;

    /* Soft blue tint over background */
    background: rgba(232, 241, 255, 0.45);
    backdrop-filter: blur(12px);
}

.glass-card {
    background: rgba(255, 255, 255, 0.55);
    backdrop-filter: blur(18px);
    border-radius: 20px;
    padding: 30px;
    box-shadow: 0 8px 25px rgba(0,0,0,0.08);
    border: 1px solid rgba(255,255,255,0.4);
}

.pill-input, 
.form-control {
    border-radius: 12px !important;
    padding: 12px !important;
    background: rgba(255,255,255,0.9) !important;
    border: 1px solid #ddd !important;
}

/* Dropdown styling */
.dropdown-toggle {
    background: rgba(255,255,255,0.95) !important;
    color: #333 !important;
    border: 1px solid #ccc !important;
    border-radius: 12px !important;
    padding: 12px !important;
}

.dropdown-menu {
    background: #fff !important;
    border-radius: 10px !important;
    border: 1px solid #ccc !important;
}

.dropdown-item:hover {
    background: rgba(0,123,255,0.12) !important;
    color: #000 !important;
}

.btn-success {
    padding: 12px 20px;
    border-radius: 12px;
    font-weight: 600;
    transition: 0.3s;
}

.btn-success:hover {
    transform: translateY(-3px);
    box-shadow: 0 7px 12px rgba(0,0,0,0.15);
}

`}
</style>


            <div className="donate-page py-5">
                <Container style={{ maxWidth: 540 }}>
                    <Card className="glass-card">

                        <h4 className="text-center text-success fw-bold mb-0">SUPPORT THE CAUSE</h4>
                        <p className="text-center small mb-4">Your contribution can change lives</p>

                        <Form onSubmit={onSubmit}>
                            {/* Dropdown */}
                            <Form.Group className="mb-3">
                                <Dropdown className="w-100">
                                    <Dropdown.Toggle className="pill-input w-100 text-start">
                                        {selectedContribution}
                                    </Dropdown.Toggle>

                                    <Dropdown.Menu className="w-100">
                                        {contributionOptions.map((option, idx) => (
                                            <Dropdown.Item
                                                key={idx}
                                                onClick={() => setSelectedContribution(option)}
                                            >
                                                {option}
                                            </Dropdown.Item>
                                        ))}
                                    </Dropdown.Menu>
                                </Dropdown>
                            </Form.Group>

                            {/* Amount */}
                            <div className="d-flex flex-wrap gap-3 mb-3">
                                {amountOptions.map((a) => (
                                    <div key={a} className="d-flex align-items-center">
                                        <Form.Check
                                            type="radio"
                                            name="amount"
                                            checked={Number(amount) === a}
                                            onChange={() => handleAmountChange(a.toString())}
                                        />
                                        <label className="ms-2">₹ {a}</label>
                                    </div>
                                ))}

                                <div className="d-flex align-items-center ms-2">
                                    <Form.Check
                                        type="radio"
                                        name="amount"
                                        checked={amount === "other"}
                                        onChange={() => handleAmountChange("other")}
                                    />
                                    <Form.Control
                                        className="pill-input ms-2"
                                        placeholder="Other Amount"
                                        value={otherAmount}
                                        onChange={(e) => {
                                            setOtherAmount(e.target.value.replace(/[^\d]/g, ""));
                                            setAmount("other");
                                        }}
                                    />
                                </div>
                            </div>

                            {errors.amount && (
                                <div className="text-danger small">{errors.amount}</div>
                            )}

                            {/* Donor Info */}
                            <Row className="g-2 mb-3">
                                <Col xs={6}>
                                    <Form.Control
                                        name="fullName"
                                        placeholder="Full Name"
                                        className="pill-input"
                                        value={form.fullName}
                                        onChange={handleChange}
                                    />
                                    {errors.fullName && <div className="text-danger small">{errors.fullName}</div>}
                                </Col>

                                <Col xs={6}>
                                    <Form.Control
                                        name="email"
                                        placeholder="Email"
                                        className="pill-input"
                                        value={form.email}
                                        onChange={handleChange}
                                    />
                                    {errors.email && <div className="text-danger small">{errors.email}</div>}
                                </Col>

                                <Col xs={6}>
                                    <Form.Control
                                        name="phone"
                                        placeholder="Phone Number"
                                        className="pill-input"
                                        value={form.phone}
                                        onChange={(e) => {
                                            const v = e.target.value.replace(/[^\d]/g, "");
                                            setForm((p) => ({ ...p, phone: v }));
                                        }}
                                    />
                                    {errors.phone && <div className="text-danger small">{errors.phone}</div>}
                                </Col>

                                <Col xs={6}>
                                    <Form.Control
                                        type="date"
                                        name="dob"
                                        className="pill-input"
                                        value={form.dob}
                                        onChange={handleChange}
                                    />
                                </Col>

                                <Col xs={6}>
                                    <Form.Control
                                        name="country"
                                        placeholder="Country"
                                        className="pill-input"
                                        value={form.country}
                                        onChange={handleChange}
                                    />
                                </Col>

                                <Col xs={6}>
                                    <Form.Control
                                        name="state"
                                        placeholder="State"
                                        className="pill-input"
                                        value={form.state}
                                        onChange={handleChange}
                                    />
                                </Col>

                                <Col xs={6}>
                                    <Form.Control
                                        name="city"
                                        placeholder="City"
                                        className="pill-input"
                                        value={form.city}
                                        onChange={handleChange}
                                    />
                                </Col>

                                <Col xs={12}>
                                    <Form.Control
                                        name="address"
                                        as="textarea"
                                        rows={2}
                                        placeholder="Address"
                                        className="pill-input"
                                        value={form.address}
                                        onChange={handleChange}
                                    />
                                </Col>

                                <Col xs={12}>
                                    <Form.Control
                                        name="pincode"
                                        placeholder="Pincode"
                                        className="pill-input"
                                        value={form.pincode}
                                        onChange={handleChange}
                                    />
                                    {errors.pincode && <div className="text-danger small">{errors.pincode}</div>}
                                </Col>
                            </Row>

                            {/* Checkbox */}
                            <Form.Group className="mb-3 d-flex">
                                <Form.Check
                                    type="checkbox"
                                    name="agree"
                                    checked={form.agree}
                                    onChange={handleChange}
                                    className="me-2"
                                />
                                <Form.Label className="small">
                                    I agree to receive updates, receipts, and campaign information.
                                </Form.Label>
                            </Form.Group>
                            {errors.agree && <div className="text-danger small">{errors.agree}</div>}

                            <div className="text-center">
                                <Button type="submit" className="btn-success px-4">
                                    Donate Now
                                </Button>
                            </div>
                        </Form>
                    </Card>
                </Container>
            </div>
        </>
    );
}
