package com.cdac.sparepart.service;

import com.cdac.sparepart.dto.product.ProductRequest;
import com.cdac.sparepart.dto.product.ProductResponse;
import com.cdac.sparepart.entity.Product;
import com.cdac.sparepart.entity.ProductCategory;
import com.cdac.sparepart.entity.Supplier;
import com.cdac.sparepart.repository.ProductCategoryRepository;
import com.cdac.sparepart.repository.ProductRepository;
import com.cdac.sparepart.repository.SupplierRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final ProductCategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;

    public ProductResponse create(ProductRequest request) {
        ProductCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        Supplier supplier = supplierRepository.findById(request.getSupplierId())
                .orElseThrow(() -> new RuntimeException("Supplier not found"));

        Product product = Product.builder()
                .imageUrl(request.getImageUrl())
                .name(request.getName())
                .description(request.getDescription())
                .category(category)
                .supplier(supplier)
                .availableQuantity(request.getAvailableQuantity())
                .suppliedQuantity(request.getSuppliedQuantity())
                .purchasePrice(request.getPurchasePrice())
                .sellingPrice(request.getSellingPrice())
                .status(request.getStatus())
                .build();

        productRepository.save(product);
        return toResponse(product);
    }

    public List<ProductResponse> findAll() {
        return productRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public ProductResponse findById(Long id) {
        Product p = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        return toResponse(p);
    }

    public ProductResponse update(Long id, ProductRequest request) {
        Product p = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        ProductCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        Supplier supplier = supplierRepository.findById(request.getSupplierId())
                .orElseThrow(() -> new RuntimeException("Supplier not found"));

        p.setImageUrl(request.getImageUrl());
        p.setName(request.getName());
        p.setDescription(request.getDescription());
        p.setCategory(category);
        p.setSupplier(supplier);
        p.setAvailableQuantity(request.getAvailableQuantity());
        p.setSuppliedQuantity(request.getSuppliedQuantity());
        p.setPurchasePrice(request.getPurchasePrice());
        p.setSellingPrice(request.getSellingPrice());
        p.setStatus(request.getStatus());

        return toResponse(productRepository.save(p));
    }

    public void delete(Long id) {
        productRepository.deleteById(id);
    }

    public ProductResponse toResponse(Product p) {
        return ProductResponse.builder()
                .id(p.getId())
                .imageUrl(p.getImageUrl())
                .name(p.getName())
                .description(p.getDescription())
                .categoryName(p.getCategory() != null ? p.getCategory().getName() : null)
                .supplierName(p.getSupplier() != null ? p.getSupplier().getName() : null)
                .availableQuantity(p.getAvailableQuantity())
                .suppliedQuantity(p.getSuppliedQuantity())
                .purchasePrice(p.getPurchasePrice())
                .sellingPrice(p.getSellingPrice())
                .profitPerUnit(p.getProfitPerUnit())
                .status(p.getStatus())
                .build();
    }
}
