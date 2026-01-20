package com.cdac.sparepart.dto.order;

import com.cdac.sparepart.entity.enums.OrderStatus;
import com.cdac.sparepart.entity.enums.PaymentStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class OrderResponse {
    private Long id;
    private String customerName;
    private String customerMobile;
    private LocalDateTime orderDate;
    private PaymentStatus paymentStatus;
    private OrderStatus orderStatus;
    private BigDecimal totalAmount;
    private List<OrderItemSummary> items;

    @Data
    @Builder
    public static class OrderItemSummary {
        private Long productId;
        private String productName;
        private String productImage;
        private Integer quantity;
        private BigDecimal unitPrice;
        private BigDecimal totalPrice;
    }
}
