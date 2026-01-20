package com.cdac.sparepart.entity;

import com.cdac.sparepart.entity.enums.ProductStatus;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String imageUrl;

    @NotBlank
    private String name;

    private String description;

    @ManyToOne
    @JoinColumn(name = "category_id")
    private ProductCategory category;

    @ManyToOne
    @JoinColumn(name = "supplier_id")
    private Supplier supplier;

    @NotNull
    private Integer availableQuantity;

    @NotNull
    private Integer suppliedQuantity;

    @NotNull
    private BigDecimal purchasePrice;

    @NotNull
    private BigDecimal sellingPrice;

    @Enumerated(EnumType.STRING)
    private ProductStatus status;

    @Transient
    public BigDecimal getProfitPerUnit() {
        return sellingPrice.subtract(purchasePrice);
    }
}
