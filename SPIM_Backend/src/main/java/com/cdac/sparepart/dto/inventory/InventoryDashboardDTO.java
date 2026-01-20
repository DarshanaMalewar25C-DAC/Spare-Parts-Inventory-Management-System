package com.cdac.sparepart.dto.inventory;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
public class InventoryDashboardDTO {
    private long totalOrders;
    private long currentOrdersCount;
    private BigDecimal totalRevenue;
    private BigDecimal totalProfit;
    private List<TopSoldProductDTO> topSoldProducts;
    private List<TopProfitableProductDTO> topProfitableProducts;
}
