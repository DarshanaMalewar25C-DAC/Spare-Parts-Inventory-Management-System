package com.cdac.sparepart.service;

import com.cdac.sparepart.dto.category.CategoryRequest;
import com.cdac.sparepart.dto.category.CategoryResponse;
import com.cdac.sparepart.entity.ProductCategory;
import com.cdac.sparepart.repository.ProductCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final ProductCategoryRepository categoryRepository;

    public CategoryResponse create(CategoryRequest req) {
        ProductCategory c = ProductCategory.builder()
                .name(req.getName())
                .description(req.getDescription())
                .build();
        categoryRepository.save(c);
        return toResponse(c);
    }

    public List<CategoryResponse> findAll() {
        return categoryRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public CategoryResponse update(Long id, CategoryRequest req) {
        ProductCategory c = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        c.setName(req.getName());
        c.setDescription(req.getDescription());
        return toResponse(categoryRepository.save(c));
    }

    public void delete(Long id) {
        categoryRepository.deleteById(id);
    }

    private CategoryResponse toResponse(ProductCategory c) {
        return CategoryResponse.builder()
                .id(c.getId())
                .name(c.getName())
                .description(c.getDescription())
                .build();
    }
}
