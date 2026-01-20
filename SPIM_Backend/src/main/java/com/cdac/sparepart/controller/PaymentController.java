package com.cdac.sparepart.controller;

import com.cdac.sparepart.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/payment")
@RequiredArgsConstructor
@CrossOrigin
public class PaymentController {

    private final OrderService orderService;

    @PostMapping("/create-razorpay-order")
    public Map<String, String> createRazorpayOrder(@RequestBody Map<String, Object> payload) {
        String fakeOrderId = "order_" + UUID.randomUUID();
        return Map.of("orderId", fakeOrderId);
    }

    @PostMapping("/verify")
    public ResponseEntity<Void> verify(@RequestBody Map<String, String> payload) {
        String razorpayOrderId = payload.get("razorpayOrderId");
        String razorpayPaymentId = payload.get("razorpayPaymentId");
        orderService.markPaymentSuccess(razorpayOrderId, razorpayPaymentId);
        return ResponseEntity.ok().build();
    }
}
