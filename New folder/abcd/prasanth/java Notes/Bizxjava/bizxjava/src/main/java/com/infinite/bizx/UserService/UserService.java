//package com.infinite.bizx.UserService;
//
//import java.util.List;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//
//import com.infinite.bizx.UserEntity.UserEntity;
//import com.infinite.bizx.UserRepository.UserRepository;
//
//@Service
//public class UserService {
//
//	@Autowired
//	private UserRepository userRepository;
//
//	public UserEntity saveUser(UserEntity user) {
//		return userRepository.save(user);
//	}
//
//	public List<UserEntity> getAllUsers() {
//		return userRepository.findAll();
//	}
//
//	public UserEntity getUserById(Long id) {
//		return userRepository.findById(id).orElse(null);
//	}
//
//	public void deleteUser(Long id) {
//		userRepository.deleteById(id);
//	}
//}
