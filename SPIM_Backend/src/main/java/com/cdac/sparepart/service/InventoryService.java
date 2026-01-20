package com.cdac.sparepart.service;

import com.cdac.sparepart.dto.inventory.InventoryDashboardDTO;
import com.cdac.sparepart.dto.inventory.TopProfitableProductDTO;
import com.cdac.sparepart.dto.inventory.TopSoldProductDTO;
import com.cdac.sparepart.entity.Order;
import com.cdac.sparepart.entity.Product;
import com.cdac.sparepart.entity.enums.PaymentStatus;
import com.cdac.sparepart.repository.OrderItemRepository;
import com.cdac.sparepart.repository.OrderRepository;
import com.cdac.sparepart.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InventoryService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;

    public InventoryDashboardDTO getTodayDashboard() {
        LocalDate today = LocalDate.now();
        return getDashboardForRange(today.atStartOfDay(), today.atTime(LocalTime.MAX));
    }

    public InventoryDashboardDTO getDashboardForRange(LocalDateTime from, LocalDateTime to) {
        List<Order> orders = orderRepository.findByDateRange(from, to);

        long totalOrders = orders.size();
        BigDecimal totalRevenue = orders.stream()
                .filter(o -> o.getPaymentStatus() == PaymentStatus.PAID)
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalProfit = orders.stream()
                .flatMap(o -> o.getItems().stream())
                .map(oi -> oi.getUnitPrice()
                        .subtract(oi.getProduct().getPurchasePrice())
                        .multiply(BigDecimal.valueOf(oi.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long currentOrdersCount = orderRepository.findCurrentOrders().size();

        List<TopSoldProductDTO> topSold = orderItemRepository
                .findTopSoldProducts(PageRequest.of(0, 5))
                .stream()
                .map(tuple -> {
                    Long productId = (Long) tuple[0];
                    Long qty = (Long) tuple[1];
                    Product p = productRepository.findById(productId).orElse(null);
                    if (p == null) return null;
                    return new TopSoldProductDTO(
                            productId,
                            p.getName(),
                            p.getCategory() != null ? p.getCategory().getName() : null,
                            qty
                    );
                })
                .filter(dto -> dto != null)
                .toList();

        List<TopProfitableProductDTO> topProfit = orderItemRepository
                .findTopProfitableProducts(PageRequest.of(0, 5))
                .stream()
                .map(tuple -> {
                    Long productId = (Long) tuple[0];
                    BigDecimal profit = (BigDecimal) tuple[1];
                    Product p = productRepository.findById(productId).orElse(null);
                    if (p == null) return null;
                    return new TopProfitableProductDTO(
                            productId,
                            p.getName(),
                            p.getCategory() != null ? p.getCategory().getName() : null,
                            profit
                    );
                })
                .filter(dto -> dto != null)
                .toList();

        return InventoryDashboardDTO.builder()
                .totalOrders(totalOrders)
                .currentOrdersCount(currentOrdersCount)
                .totalRevenue(totalRevenue)
                .totalProfit(totalProfit)
                .topSoldProducts(topSold)
                .topProfitableProducts(topProfit)
                .build();
    }
}
