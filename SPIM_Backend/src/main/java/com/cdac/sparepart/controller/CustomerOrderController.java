package com.cdac.sparepart.controller;

import com.cdac.sparepart.dto.order.OrderRequest;
import com.cdac.sparepart.dto.order.OrderResponse;
import com.cdac.sparepart.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customer/orders")
@RequiredArgsConstructor
@CrossOrigin
public class CustomerOrderController {

    private final OrderService orderService;

    @PostMapping("/create")
    @PreAuthorize("hasRole('CUSTOMER')")
    public OrderResponse create(@AuthenticationPrincipal UserDetails user,
                                @RequestParam String razorpayOrderId,
                                @Valid @RequestBody OrderRequest request) {
        return orderService.createOrder(user.getUsername(), request, razorpayOrderId);
    }

    @GetMapping
    @PreAuthorize("hasRole('CUSTOMER')")
    public List<OrderResponse> myOrders(@AuthenticationPrincipal UserDetails user) {
        return orderService.findByCustomer(user.getUsername());
    }

    @PostMapping("/{orderId}/cancel")
    @PreAuthorize("hasRole('CUSTOMER')")
    public void cancel(@PathVariable Long orderId) {
        orderService.cancelOrder(orderId);
    }
}
