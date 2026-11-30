package com.infinite.bizx.UserController;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.infinite.bizx.UserEntity.UserEntity;
import com.infinite.bizx.UserRepository.UserRepository;

@CrossOrigin("*")
@RestController
@RequestMapping("/users")
public class UserController {

	@Autowired
	UserRepository repo;

	@GetMapping("/users")
	public List<UserEntity> getALLUserEntitys() {
		List<UserEntity> userentity = repo.findAll();
		return userentity;
	}

	@GetMapping("/users/{id}")
	public UserEntity getUserEntity(@PathVariable Long id) {
		UserEntity userentity = repo.findById(id).orElse(null);
		return userentity;
	}

	@PostMapping("/users")
	@ResponseStatus(code = HttpStatus.CREATED)
	public UserEntity createUserEntity(@RequestBody UserEntity userentity) {
		return repo.save(userentity);
	}

	@PutMapping("/users/update/{id}")
	public UserEntity updateUserEntity(@PathVariable long id) {
		UserEntity userentity = repo.findById(id).get();
		userentity.setFirstname(null);
		userentity.setLastname(null);
		userentity.setUsername(null);
		userentity.setPassword(null);
		userentity.setPhonenumber(null);
		userentity.setGmailid(null);
		repo.save(userentity);
		return userentity;
	}

	@DeleteMapping("/users/delete/{id}")
	public void removeUserEntity(@PathVariable long id) {
		UserEntity userentity = repo.findById(id).get();
		repo.delete(userentity);
	}

}