package com.tariq.ecom.services.admin.category;

import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import com.tariq.ecom.repository.CategoryRepository;
import com.tariq.ecom.entity.Category;
import com.tariq.ecom.dto.CategoryDTO;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {
    private final CategoryRepository categoryRepository;

    @Override
    public Category createCategory(CategoryDTO categoryDTO) {
        Category category = new Category();
        category.setName(categoryDTO.getName());
        category.setDescription(categoryDTO.getDescription());

        return categoryRepository.save(category);
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }
} 
