package com.cdac.sparepart.service;

import com.cdac.sparepart.dto.order.OrderItemRequest;
import com.cdac.sparepart.dto.order.OrderRequest;
import com.cdac.sparepart.dto.order.OrderResponse;
import com.cdac.sparepart.entity.*;
import com.cdac.sparepart.entity.enums.OrderStatus;
import com.cdac.sparepart.entity.enums.PaymentStatus;
import com.cdac.sparepart.repository.OrderRepository;
import com.cdac.sparepart.repository.ProductRepository;
import com.cdac.sparepart.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Transactional
    public OrderResponse createOrder(String username, OrderRequest request, String razorpayOrderId) {
        User customer = userRepository.findByUsername(username).orElse(null);

        List<OrderItem> orderItems = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemRequest itemReq : request.getItems()) {
            Product product = productRepository.findById(itemReq.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            if (product.getAvailableQuantity() < itemReq.getQuantity()) {
                throw new RuntimeException("Insufficient stock for " + product.getName());
            }

            product.setAvailableQuantity(product.getAvailableQuantity() - itemReq.getQuantity());
            productRepository.save(product);

            BigDecimal unitPrice = product.getSellingPrice();
            BigDecimal itemTotal = unitPrice.multiply(BigDecimal.valueOf(itemReq.getQuantity()));
            total = total.add(itemTotal);

            OrderItem oi = OrderItem.builder()
                    .product(product)
                    .quantity(itemReq.getQuantity())
                    .unitPrice(unitPrice)
                    .totalPrice(itemTotal)
                    .productNameSnapshot(product.getName())
                    .productDescriptionSnapshot(product.getDescription())
                    .productImageSnapshot(product.getImageUrl())
                    .build();
            orderItems.add(oi);
        }

        Order order = Order.builder()
                .customer(customer)
                .customerName(request.getCustomerName())
                .customerMobile(request.getCustomerMobile())
                .orderDate(LocalDateTime.now())
                .paymentStatus(PaymentStatus.PENDING)
                .orderStatus(OrderStatus.BOOKED)
                .razorpayOrderId(razorpayOrderId)
                .totalAmount(total)
                .build();

        orderItems.forEach(oi -> oi.setOrder(order));
        order.setItems(orderItems);

        return toResponse(orderRepository.save(order));
    }

    public void markPaymentSuccess(String razorpayOrderId, String paymentId) {
        Order order = orderRepository.findAll().stream()
                .filter(o -> razorpayOrderId.equals(o.getRazorpayOrderId()))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setPaymentStatus(PaymentStatus.PAID);
        order.setOrderStatus(OrderStatus.CONFIRMED);
        order.setRazorpayPaymentId(paymentId);
        orderRepository.save(order);
    }

    public void cancelOrder(Long orderId) {
        Order o = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        if (o.getOrderStatus() == OrderStatus.DELIVERED) {
            throw new RuntimeException("Cannot cancel delivered order");
        }
        o.setOrderStatus(OrderStatus.CANCELLED);
        orderRepository.save(o);
    }

    public List<OrderResponse> findByCustomer(String username) {
        return orderRepository.findByCustomerUsername(username).stream()
                .map(this::toResponse)
                .toList();
    }

    public List<OrderResponse> findAll() {
        return orderRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    private OrderResponse toResponse(Order o) {
        return OrderResponse.builder()
                .id(o.getId())
                .customerName(o.getCustomerName())
                .customerMobile(o.getCustomerMobile())
                .orderDate(o.getOrderDate())
                .paymentStatus(o.getPaymentStatus())
                .orderStatus(o.getOrderStatus())
                .totalAmount(o.getTotalAmount())
                .items(o.getItems().stream()
                        .map(oi -> OrderResponse.OrderItemSummary.builder()
                                .productId(oi.getProduct().getId())
                                .productName(oi.getProductNameSnapshot())
                                .productImage(oi.getProductImageSnapshot())
                                .quantity(oi.getQuantity())
                                .unitPrice(oi.getUnitPrice())
                                .totalPrice(oi.getTotalPrice())
                                .build())
                        .toList())
                .build();
    }
}
