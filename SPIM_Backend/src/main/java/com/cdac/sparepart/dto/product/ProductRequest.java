package com.cdac.sparepart.dto.product;

import com.cdac.sparepart.entity.enums.ProductStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class ProductRequest {
    private String imageUrl;
    @NotBlank
    private String name;
    private String description;
    @NotNull
    private Long categoryId;
    @NotNull
    private Long supplierId;
    @NotNull
    private Integer availableQuantity;
    @NotNull
    private Integer suppliedQuantity;
    @NotNull
    private BigDecimal purchasePrice;
    @NotNull
    private BigDecimal sellingPrice;
    @NotNull
    private ProductStatus status;
}
