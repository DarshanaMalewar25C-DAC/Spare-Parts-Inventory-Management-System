package com.cdac.sparepart.controller;

import com.cdac.sparepart.dto.product.ProductResponse;
import com.cdac.sparepart.entity.Product;
import com.cdac.sparepart.entity.enums.ProductStatus;
import com.cdac.sparepart.repository.ProductRepository;
import com.cdac.sparepart.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customer/products")
@RequiredArgsConstructor
@CrossOrigin
public class CustomerProductController {

    private final ProductRepository productRepository;
    private final ProductService productService;

    @GetMapping("/category/{categoryId}")
    @PreAuthorize("hasRole('CUSTOMER')")
    public List<ProductResponse> byCategory(@PathVariable Long categoryId) {
        List<Product> list = productRepository.findByCategoryIdAndStatus(categoryId, ProductStatus.ACTIVE);
        return list.stream().map(productService::toResponse).toList();
    }
}
