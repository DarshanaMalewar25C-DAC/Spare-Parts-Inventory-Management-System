package com.cdac.sparepart.repository;

import com.cdac.sparepart.entity.Product;
import com.cdac.sparepart.entity.enums.ProductStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategoryIdAndStatus(Long categoryId, ProductStatus status);
}
